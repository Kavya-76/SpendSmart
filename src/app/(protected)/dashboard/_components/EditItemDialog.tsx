"use client";

import React, { useState, useEffect, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog";
import { IItem } from "./ItemList";
import EmojiPicker from "emoji-picker-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { toast } from "sonner";
// import { IItem } from "@/models/Income";

interface EditItemDialogProps {
  type: string;
  open: boolean;
  onClose: () => void;
  editItemInfo: IItem | null;
  refreshData: () => void;
}

const EditItemDialog: React.FC<EditItemDialogProps> = ({
  type,
  editItemInfo,
  open,
  onClose,
  refreshData,
}) => {
  // Always declare hooks at the top level
  const [emojiIcon, setEmojiIcon] = useState<string>("😊");
  const [openEmojiPicker, setOpenEmojiPicker] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const [amount, setAmount] = useState<number>();
  const [description, setDescription] = useState<string>("");
  const [createdAt, setCreatedAt] = useState<Date | undefined>();
  const [isPending, startTransition] = useTransition();

  const Type = type.charAt(0).toUpperCase() + type.slice(1);

  useEffect(() => {
    if (editItemInfo) {
      setEmojiIcon(editItemInfo.icon || "😊");
      setAmount(editItemInfo.amount);
      setTitle(editItemInfo.title);
      setDescription(editItemInfo.description || "");
      setCreatedAt(new Date(editItemInfo.createdAt));
    }
  }, [editItemInfo]);

  const onUpdate = async () => {
    startTransition(() => {
      axios
        .put("/api/edit-item", {
          id: editItemInfo?._id,
          icon: emojiIcon,
          title,
          amount,
          description,
          createdAt,
          type: type,
        })
        .then(() => {
          refreshData();
          toast(`${type} Updated Successfully`);
          onClose();
        })
        .catch((err) => {
          console.error("Error:", err);
        });
    });
  };

  // Conditionally render based on editItemInfo
  if (!editItemInfo) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update {Type}</DialogTitle>
        </DialogHeader>
        <div className="mt-2">
          <Button
            variant="outline"
            className="text-lg"
            onClick={() => setOpenEmojiPicker(!openEmojiPicker)}
          >
            {emojiIcon}
          </Button>
          {openEmojiPicker && (
            <div className="absolute z-20">
              <EmojiPicker
                onEmojiClick={(e) => {
                  setEmojiIcon(e.emoji);
                  setOpenEmojiPicker(false);
                }}
              />
            </div>
          )}
          <div className="mt-2">
            <Label htmlFor="title" className="text-right">
              {Type} Name
            </Label>
            <Input
              id="title"
              value={title}
              disabled={isPending}
              placeholder="e.g. Home Decor"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="mt-2">
            <Label htmlFor="amount" className="text-right">
              {Type} Amount
            </Label>
            <Input
              id="amount"
              value={amount || ""}
              disabled={isPending}
              type="number"
              placeholder="e.g. 5000$"
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>
          <div className="mt-2">
            <Label htmlFor="description" className="text-right">
              {Type} Description
            </Label>
            <Input
              id="description"
              value={description}
              disabled={isPending}
              placeholder="Add a description (optional)"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="mt-2">
            <Label htmlFor="date" className="text-right">
              {Type} Date
            </Label>
            <div id="date">
              <DatePicker date={createdAt} setDate={setCreatedAt} />
            </div>
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button
              disabled={!(title && amount)}
              onClick={onUpdate}
              className="mt-5 w-full rounded-full"
            >
              Update {Type}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};


export default EditItemDialog;
