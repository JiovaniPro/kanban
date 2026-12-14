import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom n'implémente pas l'ouverture des <dialog>.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

afterEach(cleanup);
