import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MyComponent from "./MyComponent";
import fetchMock from "jest-fetch-mock";
import "@testing-library/jest-dom";
fetchMock.enableMocks();

beforeEach(() => {
  fetchMock.resetMocks();
});


test("データ取得前は '読み込み中' が表示され、取得後にタイトルが表示される", async () => {
  fetchMock.mockResponseOnce(
    JSON.stringify({"title": "Hello, Flask!", "status": "success"}));

  render(<MyComponent />);

  // まず、"読み込み中..." が表示されているか確認
  expect(screen.getByText("読み込み中...")).toBeInTheDocument();

  // データ取得が完了するまで待機
  await waitFor(() => expect(screen.getByText("データ: Hello, Flask!")).toBeInTheDocument());
});
