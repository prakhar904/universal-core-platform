import express from "express";
import cors from "cors";
import { createRuntime } from "@opencalw/agent-runtime";
import { createPluginRegistry } from "@opencalw/plugin-sdk";
import { gmailPlugin } from "@opencalw/plugin-gmail";
import { calendarPlugin } from "@opencalw/plugin-calendar";
import { telegramPlugin } from "@opencalw/plugin-telegram";
import { mcpPlugin } from "@opencalw/plugin-mcp";

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

const registry = createPluginRegistry();
[gmailPlugin, calendarPlugin, telegramPlugin, mcpPlugin].forEach((plugin) =>
  registry.register(plugin)
);

const runtime = createRuntime({ pluginRegistry: registry });

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "core-platform" });
});

app.get("/plugins", (_req, res) => {
  res.json(registry.list());
});

app.get("/agents", (_req, res) => {
  res.json(runtime.listAgents());
});

app.post("/agents", (req, res) => {
  const agent = runtime.addAgent(req.body || {});
  res.status(201).json(agent);
});

app.post("/chat", async (req, res) => {
  const { message, agentId, model } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: "message is required" });
  }

  const result = await runtime.chat({ message, agentId, model });
  res.json(result);
});

app.post("/tools/:pluginId/:toolName", async (req, res) => {
  const { pluginId, toolName } = req.params;
  const args = req.body || {};

  try {
    const result = await registry.callTool(pluginId, toolName, args);
    res.json({ ok: true, result });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
});

app.listen(port, () => {
  console.log(`core-platform listening on http://localhost:${port}`);
});
