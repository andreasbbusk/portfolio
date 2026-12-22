// Lets a browser agent operate the site's UI SDK components through WebMCP.
// Browsers without the API never download the bridge.
if ("modelContext" in document) {
  void import("@ui-sdk/react/agent").then(({ createAgent, registerTools }) =>
    registerTools(createAgent(), { allow: () => true }),
  );
}
