import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// permet d'ouvrir les <dialog> dans les tests
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

afterEach(cleanup);
