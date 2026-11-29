import { listDocuments } from "@/server/modules/knowledge/queries/list-documents";
import { handle } from "@/server/http/handle";

export const GET = handle("documents", async () => Response.json(await listDocuments()));
