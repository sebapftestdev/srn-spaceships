import * as React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { FactionFilter } from "@/components/FactionFilter";

describe("FactionFilter", () => {
  it("calls onChange with selected faction", () => {
    const onChange = jest.fn();
    const { getByText } = render(
      <FactionFilter factions={["Empire", "Rebels"]} value="ALL" onChange={onChange} />
    );

    fireEvent.press(getByText("Empire"));
    expect(onChange).toHaveBeenCalledWith("Empire");
  });
});
