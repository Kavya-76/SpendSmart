import React from 'react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import axios from 'axios'
import { toast } from 'sonner'

interface DeleteItemProps{
    itemId: string;
    type: string;
    open: boolean;
    refreshData: ()=> void
    onClose: () => void;
}

const DeleteItemDialog:React.FC<DeleteItemProps> = ({itemId, type, open, refreshData, onClose}) => {
    const Type = type.charAt(0).toUpperCase()+type.slice(1);
    const deleteItem = async () => {
        try {
          await axios.delete("/api/delete-item",{
            params: {
                itemId,
                type
            }
          });
          refreshData();
          toast.success(`${Type} deleted!`);
          onClose();
        } catch (error) {
          console.error("Error deleting: ", error);
        }
      };

  return (
    <div>
      <AlertDialog open={open} onOpenChange={onClose}>
            {/* <AlertDialogTrigger asChild>
                <Button className="flex gap-2 rounded-full" variant="destructive">
                <Trash className="h-8 w-8 items-center rounded-lg p-2 text-red-500 bg-red-500/10" />
            </AlertDialogTrigger> */}
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  your current {type} and remove your data
                  from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={deleteItem}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
    </div>
  )
}

export default DeleteItemDialog
