import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve([]),
    }),
  );
});

afterEach(() => {
  jest.resetAllMocks();
});

test("renders salon hero heading and booking section", async () => {
  render(<App />);
  expect(screen.getByText(/Откройте новую себя/i)).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Онлайн запись/i }),
  ).toBeInTheDocument();
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(2));
});
