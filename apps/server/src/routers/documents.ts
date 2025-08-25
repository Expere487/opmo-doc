import { auth } from "@/lib/auth";
import { Hono } from "hono";
import prisma from "../../prisma";

const documentsRouter = new Hono();

documentsRouter.get("/", async (c) => {
    const session = await auth.api.getSession({
        headers: c.req.raw.headers
    });
    if (!session) {
        return c.json({ error: "Unauthorized" }, 401);
    }
    const documents = await prisma.documents.findMany({
        where: {
            user_id: session.user.id,
        },
    });
    return c.json({ documents });
});

documentsRouter.post("/", async (c) => {
    const session = await auth.api.getSession(c.req.raw);
    if (!session) {
        return c.json({ error: "Unauthorized" }, 401);
    }
    const { document_name, document_content } = await c.req.json();
    const document = await prisma.documents.create({
        data: {
            document_name,
            document_content,
            created_at: new Date(),
            user_id: session.user.id,
        },
    });
    return c.json({ document });
});

documentsRouter.delete("/:id", async (c) => {

    const session = await auth.api.getSession(c.req.raw);
    if (!session) {
        return c.json({ error: "Unauthorized" }, 401);
    }
    const { id } = c.req.param();
    const document = await prisma.documents.delete({
        where: {
            id: id,
        },
    });
    return c.json({ document });
});

documentsRouter.put("/:id", async (c) => {
    const session = await auth.api.getSession(c.req.raw);
    if (!session) {
        return c.json({ error: "Unauthorized" }, 401);
    }
    const { id } = c.req.param();
    const { document_name, document_content } = await c.req.json();
    const document = await prisma.documents.update({
        where: {
            id: id,
        },
        data: {
            document_name,
            document_content,
            updated_at: new Date(),
        },
    });
    return c.json({ document });
});

export default documentsRouter;