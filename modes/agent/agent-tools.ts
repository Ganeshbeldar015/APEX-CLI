import { tool } from "ai";
import { z } from "zod";
import { ToolExecutor } from "./tool-executor";

export function createAgentTools(executor: ToolExecutor) {
  return {
    read_file: tool({
      description: "Read a file from the codebase. Use a path relative to the root of the project.",
      inputSchema: z.object({
        path: z.string().describe("The relative path to the file to read"),
      }),
      execute: async ({ path: p }) => executor.readFile(p),
    }),

    create_file: tool({
      description: "Stage creation of a new (not written until the user approves).",
      inputSchema: z.object({
        path: z.string(),
        content: z.string(),
      }),
      execute: async ({ path: p, content }) => executor.createFile(p, content),
    }),


    modify_file: tool({
      description: "Stage full-file replacement for an existing file (pending approval).",
      inputSchema: z.object({
        path: z.string(),
        content: z.string().describe("Complete new file content"),
      }),
      execute: async ({ path: p, content }) => executor.modifyFile(p, content),
    }),

    delete_file: tool({
      description: "Stage file deletion (pending approval).",
      inputSchema: z.object({
        path: z.string(),
      }),
      execute: async ({ path }) => executor.deleteFile(path),
    }),

    create_folder: tool({
      description: "Stage folder creation (pending approval).",
      inputSchema: z.object({
        path: z.string().describe("The relative path to the folder to create"),
      }),
      execute: async ({ path }) => executor.createFolder(path),
    }),

    list_files: tool({
      description: "List files and directories in a directory.",
      inputSchema: z.object({
        path: z.string().describe("The relative path to the directory to list"),
        recursive: z.boolean().optional().describe("Whether to list files recursively"),
      }),
      execute: async ({ path, recursive }) => executor.listFiles(path, recursive),
    }),

    search_files: tool({
      description: "Search for files by name glob pattern and optionally by content query.",
      inputSchema: z.object({
        root: z.string().describe("The relative path of the directory to start searching from"),
        pattern : z.string().optional().describe("Optional glob pattern to filter files"),
        content_contains: z.string().optional().describe("Optional content query to search within files"),
      }),
      execute: async ({ root, pattern, content_contains }) =>
        executor.searchFiles(
          root,
          pattern,
          content_contains
        ),
    }), 

    analyze_codebase: tool({
      description: "Get a summary of the number of files and folders in a directory.",
      inputSchema: z.object({
      path: z.string().describe("The relative path of the directory to analyze"),
      }),
      execute: async ({ path }) => executor.analyzeCodebase(path),
    }),
    
    execute_shell: tool({
      description: "Queue a shell command for execution.",
      inputSchema: z.object({
        command: z.string().describe("The shell command to queue"),
      }),
      execute: async ({ command }) => executor.queueShell(command),
    }),

    list_skills: tool({
      description: "List available agent skills (in agents/).",
      inputSchema: z.object({}),
      execute: async () => executor.listSkills(),
    }),

    read_skill: tool({
      description: "Read the contents of an agent skill.",
      inputSchema: z.object({
        skillPath: z.string().describe("The path to the skill file to read"),
      }),
      execute: async ({ skillPath }) => executor.readSkill(skillPath),
    }),
  };
}