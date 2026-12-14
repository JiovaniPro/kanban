import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom ne sait pas ouvrir un <dialog>
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

afterEach(cleanup);
