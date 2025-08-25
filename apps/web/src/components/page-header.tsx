import { SidebarTrigger } from "./ui/sidebar";
import { NavActions } from "./nav-actions";
import { Breadcrumb, BreadcrumbPage, BreadcrumbItem, BreadcrumbList } from "./ui/breadcrumb";
import { Separator } from "./ui/separator";

export default function PageHeader({ title }: { title: string }) {
    let docTitle: string = title || "Untitled Document"
    return (
        <header className="flex h-14 shrink-0 items-center gap-2 border-b">
            <div className="flex flex-1 items-center gap-2 px-3">
                <SidebarTrigger />
                <Separator
                    orientation="vertical"
                    className="mr-2 data-[orientation=vertical]:h-4"
                />
                <Breadcrumb className="w-full overflow-x-auto">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbPage className="line-clamp-1">
                                <div contentEditable={true} className="cursor-text hover:bg-muted/50 rounded-md p-1 w-full max-w-5xl px-2">
                                    {docTitle}
                                </div>
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
            <div className="ml-auto px-3">
                <NavActions />
            </div>
        </header>
    )
}