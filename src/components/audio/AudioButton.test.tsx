import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AudioProvider } from "../../contexts/AudioProvider";
import { AudioManager } from "../../services/audioManager";
import { AudioButton } from "./AudioButton";

describe("AudioButton", () => {
  it("TC-018: tanpa file audio tidak menampilkan tombol palsu", () => {
    render(
      <AudioProvider manager={new AudioManager(() => null)}>
        <AudioButton id="x" label="Dengar x" />
      </AudioProvider>,
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Audio belum tersedia")).toBeInTheDocument();
  });
});
