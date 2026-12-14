import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

import { render, screen, fireEvent } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Modal from "../Modal";

const prototype = HTMLDialogElement.prototype;

const originalShowModal = Object.getOwnPropertyDescriptor(
  prototype,
  "showModal",
);

const originalClose = Object.getOwnPropertyDescriptor(prototype, "close");

beforeEach(() => {
  Object.defineProperty(prototype, "showModal", {
    configurable: true,
    value: vi.fn(function () {
      this.setAttribute("open", "");
    }),
  });

  Object.defineProperty(prototype, "close", {
    configurable: true,
    value: vi.fn(function () {
      this.removeAttribute("open");
    }),
  });
});

afterEach(() => {
  if (originalShowModal) {
    Object.defineProperty(prototype, "showModal", originalShowModal);
  } else {
    delete prototype.showModal;
  }

  if (originalClose) {
    Object.defineProperty(prototype, "close", originalClose);
  } else {
    delete prototype.close;
  }
});

describe("Modal", () => {
  it("opens when isOpen is true", () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Reading History">
        Saved readings
      </Modal>,
    );

    expect(
      screen.getByRole("dialog", {
        name: "Reading History",
      }),
    ).toHaveAttribute("open");
  });

  it("renders its content", () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Preferences">
        Enable reversed cards
      </Modal>,
    );

    expect(screen.getByText("Enable reversed cards")).toBeInTheDocument();
  });

  it("calls onClose from the close button", async () => {
    const user = userEvent.setup();

    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Preferences">
        Settings
      </Modal>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Close dialog",
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("handles the native cancel event", () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Preferences">
        Settings
      </Modal>,
    );

    fireEvent(
      screen.getByRole("dialog"),
      new Event("cancel", {
        cancelable: true,
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes when isOpen becomes false", () => {
    const { rerender } = render(
      <Modal isOpen onClose={vi.fn()} title="Preferences">
        Settings
      </Modal>,
    );

    rerender(
      <Modal isOpen={false} onClose={vi.fn()} title="Preferences">
        Settings
      </Modal>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
