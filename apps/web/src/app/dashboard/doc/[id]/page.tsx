import DocPage from "@/components/pages/DocPage";

export default async function Page({ params }: { params: { id: string } }) {
    const { id } = await params;
    return <DocPage documentId={id} />;
}
