import type { SessionUser } from "@/lib/auth/auth.server";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { getInitials } from "@/lib/get-initials";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { ImageIcon, X } from "lucide-react";
import { useRef, useState } from "react";
import { useCreateTweet } from "@/lib/mutations";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import toast from "react-hot-toast";

interface TweetComposerProps {
  user?: SessionUser;
  placeholder?: string;
  onSubmit?: (content: string, imageUrl?: string) => void;
  onCancel?: () => void;
}

export default function TweetComposer({
  user,
  placeholder = "What's Happening?",
  onSubmit,
  onCancel,
}: TweetComposerProps) {
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createTweet = useCreateTweet();

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // validate file is image
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }

    // validate file size
    if (file.size > 1024 * 1024 * 5) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    setSelectedFile(file);
    const previewURL = URL.createObjectURL(file);
    setSelectedImage(previewURL);
  }

  function removeImage() {
    setSelectedFile(null);
    setSelectedImage(null);
  }

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    if (!content.trim() || isLoading) return;

    setIsLoading(true);

    try {
      let imageUrl: string | undefined;

      if (selectedFile) {
        setIsUploading(true);
        try {
          imageUrl = await uploadImageToCloudinary(selectedFile);
        } catch {
          toast.error("Failed to upload image");
          return;
        } finally {
          setIsUploading(false);
        }
      }

      if (onSubmit) {
        onSubmit(content.trim(), imageUrl);
        setContent("");
        setSelectedFile(null);
        setSelectedImage(null);
      } else {
        await createTweet.mutateAsync({ content: content.trim(), imageUrl });
        setContent("");
        setSelectedFile(null);
        setSelectedImage(null);
      }
    } catch {
      // The mutation already showed the error; keep the draft for a retry.
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="border-b border-border p-4">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="flex space-x-3">
          {user && (
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar ?? undefined} />
              <AvatarFallback> {getInitials(user.name ?? "")} </AvatarFallback>
            </Avatar>
          )}
          <div className="min-w-0 flex-1 space-y-3">
            <Textarea
              placeholder={placeholder}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[100px] border-0 resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0 dark:bg-transparent"
              maxLength={280}
            />

            {selectedImage && (
              <div className="relative">
                <img
                  src={selectedImage}
                  alt="Selected"
                  className="max-w-full max-h-80 rounded-lg object-cover"
                />
                <Button
                  type="button"
                  onClick={removeImage}
                  aria-label="Remove image"
                  className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-70"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-y-2">
              <div className="flex space-x-4">
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                  ref={fileInputRef}
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant={"ghost"}
                  type="button"
                  aria-label="Add image"
                  className="text-blue-500 hover:text-blue-600 p-2"
                >
                  <ImageIcon className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground">
                  {content.length}/280
                </span>

                {onCancel && (
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full px-4 sm:px-6"
                    onClick={onCancel}
                  >
                    Cancel
                  </Button>
                )}

                <Button
                  type="submit"
                  className="rounded-full px-4 sm:px-6"
                  disabled={!content.trim() || content.length > 280}
                >
                  {isLoading
                    ? "Posting..."
                    : isUploading
                      ? "Uploading..."
                      : "Tweet"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
