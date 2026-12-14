import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as usersApi from "@/features/users/services/users-api";
import * as api from "../../services/tasks-api";
import { useTasksStore } from "../../store/tasks-store";
import type { Task } from "../../types/task";
import { TaskBoard } from "./TaskBoard";

vi.mock("../../services/tasks-api");
vi.mock("@/features/users/services/users-api");

const task: Task = {
  id: 1,
  title: "Écrire le README",
  description: "Commandes et choix techniques",
  status: "TODO",
  priority: "HIGH",
  assigneeId: 1,
};
const initialState = useTasksStore.getState();

// jsdom n'a pas de DataTransfer
function fakeDataTransfer() {
  const data = new Map<string, string>();
  return {
    setData: (type: string, value: string) => void data.set(type, value),
    getData: (type: string) => data.get(type) ?? "",
    get types() {
      return [...data.keys()];
    },
  };
}

const column = (name: string) => screen.getByRole("region", { name });

beforeEach(() => {
  vi.resetAllMocks();
  useTasksStore.setState(initialState, true);
  vi.mocked(api.fetchTasks).mockResolvedValue([task]);
  vi.mocked(usersApi.fetchUsers).mockResolvedValue([
    { id: 1, name: "Alice Martin" },
  ]);
});

describe("TaskBoard", () => {
  it("affiche la carte dans sa colonne et la déplace", async () => {
    vi.mocked(api.updateTaskStatus).mockResolvedValue({
      ...task,
      status: "DONE",
    });
    render(<TaskBoard />);
    const select = await screen.findByLabelText(
      "Statut de « Écrire le README »",
    );
    expect(within(column("À faire")).getByText("Haute")).toBeTruthy();

    fireEvent.change(select, { target: { value: "DONE" } });

    expect(
      within(column("Terminé")).getByText("Écrire le README"),
    ).toBeTruthy();
    expect(within(column("À faire")).getByText("Aucune tâche")).toBeTruthy();
  });

  it("refuse un titre vide dans le formulaire", async () => {
    render(<TaskBoard />);
    fireEvent.click(
      await screen.findByRole("button", { name: "Nouvelle tâche" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Créer" }));

    expect(screen.getByRole("alert").textContent).toContain(
      "Le titre est obligatoire",
    );
    expect(api.createTask).not.toHaveBeenCalled();
  });

  it("ne supprime qu'après confirmation", async () => {
    render(<TaskBoard />);
    fireEvent.click(await screen.findByRole("button", { name: "Supprimer" }));
    expect(api.deleteTask).not.toHaveBeenCalled();

    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Supprimer" }));

    expect(await screen.findByText(/Aucune tâche pour l'instant/)).toBeTruthy();
    expect(api.deleteTask).toHaveBeenCalledWith(1);
  });

  it("rend le focus au bouton d'origine après Annuler", async () => {
    render(<TaskBoard />);
    const opener = await screen.findByRole("button", { name: "Modifier" });
    opener.focus();
    fireEvent.click(opener);
    const cancel = screen.getByRole("button", { name: "Annuler" });
    cancel.focus();
    fireEvent.click(cancel);

    expect(document.activeElement).toBe(opener);
  });

  it("déplace la tâche par glisser-déposer (moveTask au drop)", async () => {
    vi.mocked(api.updateTaskStatus).mockResolvedValue({
      ...task,
      status: "IN_PROGRESS",
    });
    render(<TaskBoard />);
    const card = (await screen.findByText("Écrire le README")).closest(
      "article",
    )!;
    const dataTransfer = fakeDataTransfer();
    fireEvent.dragStart(card, { dataTransfer });

    // déposer dans sa propre colonne ne fait rien
    fireEvent.drop(column("À faire"), { dataTransfer });
    expect(api.updateTaskStatus).not.toHaveBeenCalled();

    fireEvent.dragOver(column("En cours"), { dataTransfer });
    fireEvent.drop(column("En cours"), { dataTransfer });
    expect(api.updateTaskStatus).toHaveBeenCalledWith(1, "IN_PROGRESS");
    expect(
      within(column("En cours")).getByText("Écrire le README"),
    ).toBeTruthy();
  });

  it("confirme la suppression par un message", async () => {
    render(<TaskBoard />);
    fireEvent.click(await screen.findByRole("button", { name: "Supprimer" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Supprimer" }));

    expect(await screen.findByText("Tâche supprimée.")).toBeTruthy();
  });

  it("filtre les colonnes par statut avec les onglets", async () => {
    render(<TaskBoard />);
    fireEvent.click(await screen.findByRole("radio", { name: "Terminé" }));

    expect(screen.queryByRole("region", { name: "À faire" })).toBeNull();
    expect(column("Terminé")).toBeTruthy();
  });

  it("préremplit le statut quand on ajoute depuis une colonne", async () => {
    render(<TaskBoard />);
    fireEvent.click(
      await screen.findByRole("button", {
        name: "Ajouter une tâche dans « En cours »",
      }),
    );

    const status = within(screen.getByRole("dialog")).getByRole("combobox", {
      name: "Statut",
    }) as HTMLSelectElement;
    expect(status.value).toBe("IN_PROGRESS");
  });

  it("garde le focus sur la liste de statut après un déplacement", async () => {
    vi.mocked(api.updateTaskStatus).mockResolvedValue({
      ...task,
      status: "DONE",
    });
    render(<TaskBoard />);
    const name = "Statut de « Écrire le README »";
    const select = await screen.findByLabelText(name);
    select.focus();
    fireEvent.change(select, { target: { value: "DONE" } });

    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByLabelText(name)),
    );
  });

  it("filtre sur une personne en cliquant son avatar", async () => {
    vi.mocked(api.fetchTasks).mockResolvedValue([
      task,
      { ...task, id: 2, title: "Préparer la démo", assigneeId: null },
    ]);
    render(<TaskBoard />);
    const alice = await screen.findByRole("button", { name: "Alice Martin" });

    fireEvent.click(alice);
    expect(alice.getAttribute("aria-pressed")).toBe("true");
    expect(screen.queryByText("Préparer la démo")).toBeNull();

    fireEvent.click(alice);
    expect(screen.getByText("Préparer la démo")).toBeTruthy();
  });

  it("propose d'effacer les filtres quand rien ne correspond", async () => {
    render(<TaskBoard />);
    const search = await screen.findByRole("searchbox", {
      name: "Rechercher par titre",
    });
    fireEvent.change(search, { target: { value: "zzz" } });

    const empty = await screen.findByText(
      "Aucune tâche ne correspond à vos filtres.",
    );
    fireEvent.click(
      within(empty.parentElement!).getByRole("button", {
        name: "Effacer les filtres",
      }),
    );

    expect(screen.getByText("Écrire le README")).toBeTruthy();
    expect((search as HTMLInputElement).value).toBe("");
  });

  it("ouvre la recherche avec / et une nouvelle tâche avec N", async () => {
    render(<TaskBoard />);
    await screen.findByText("Écrire le README");
    const search = screen.getByRole("searchbox", {
      name: "Rechercher par titre",
    });

    fireEvent.keyDown(document.body, { key: "/" });
    expect(document.activeElement).toBe(search);

    fireEvent.keyDown(search, { key: "n" });
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.keyDown(document.body, { key: "n" });
    expect(screen.getByRole("dialog", { name: "Nouvelle tâche" })).toBeTruthy();
  });

  it("crée la tâche avec Ctrl+Entrée depuis la description", async () => {
    vi.mocked(api.createTask).mockResolvedValue({ ...task, id: 3 });
    render(<TaskBoard />);
    fireEvent.click(
      await screen.findByRole("button", { name: "Nouvelle tâche" }),
    );
    const dialog = screen.getByRole("dialog");
    fireEvent.change(within(dialog).getByRole("textbox", { name: "Titre" }), {
      target: { value: "Relire la démo" },
    });
    fireEvent.keyDown(
      within(dialog).getByRole("textbox", { name: "Description" }),
      { key: "Enter", ctrlKey: true },
    );

    await waitFor(() =>
      expect(api.createTask).toHaveBeenCalledWith(
        expect.objectContaining({ title: "Relire la démo" }),
      ),
    );
  });

  it("propose de réessayer quand le chargement échoue", async () => {
    vi.mocked(api.fetchTasks).mockRejectedValueOnce(
      new Error("API injoignable"),
    );
    vi.mocked(usersApi.fetchUsers).mockRejectedValueOnce(
      new Error("API injoignable"),
    );
    render(<TaskBoard />);
    fireEvent.click(await screen.findByRole("button", { name: "Réessayer" }));
    expect(await screen.findByText("Écrire le README")).toBeTruthy();
    expect(
      (await screen.findAllByRole("option", { name: "Alice Martin" })).length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText(/Utilisateurs indisponibles/)).toBeNull();
  });
});
