import { Button } from "@/components/ui/button.jsx";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog.jsx";
import { safeFormat } from "@/lib/dateUtils.js";

export default function NotificationDialog({ open, onOpenChange, notification }) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        {notification?.title}
                    </DialogTitle>
                    <DialogDescription>
                        {safeFormat(notification?.createdAt)}
                    </DialogDescription>
                </DialogHeader>

                <p className="text-sm whitespace-pre-line wrap-break-word">
                    {notification?.message}
                </p>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button">Chiudi</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}