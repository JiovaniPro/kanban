import { fireEvent, render, screen, within } from "@testing-library/react";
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
