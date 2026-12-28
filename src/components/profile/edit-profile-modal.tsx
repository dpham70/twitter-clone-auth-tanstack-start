import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { getInitials } from "@/lib/get-initials";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useUpdateProfile } from "@/lib/mutations";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import toast from "react-hot-toast";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    username?: string | null;
    bio?: string | null;
    avatar?: string | null;
    image?: string | null;
  };
}

export default function EditProfileModal({
  isOpen,
  onClose,
  user,
}: EditProfileModalProps) {
  const [banner, setBanner] = useState<string | null>(
    user.image?.startsWith("https://res.cloudinary.com/") ? user.image : null,
  );
  const [avatar, setAvatar] = useState<string | null>(user.avatar || null);
  const [formData, setFormData] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio || "",
  });

  const bannerInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const updateProfile = useUpdateProfile();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  async function handleImageUpload(file: File, type: "avatar" | "banner") {
    try {
      const imageUrl = await uploadImageToCloudinary(file);
      if (type === "avatar") {
        setAvatar(imageUrl);
      } else {
        setBanner(imageUrl);
      }
    } catch (err) {
      console.error("error uploading image:", err);
      toast.error("Failed to upload image");
    }
  }

  function handleFileChange(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "avatar" | "banner",
  ) {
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

    handleImageUpload(file, type);
  }

  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    updateProfile.mutate(
      {
        ...formData,
        avatar: avatar || undefined,
        banner: banner || undefined,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="relative">
            <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg overflow-hidden relative">
              {banner && (
                <img
                  src={banner}
                  alt="Banner"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>

            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) => handleFileChange(e, "banner")}
              ref={bannerInputRef}
            />
            <Button
              onClick={() => bannerInputRef.current?.click()}
              aria-label="Change banner"
              variant={"ghost"}
              type="button"
              className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-70"
            >
              <Camera className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center space-x-4 -mt-16 ml-4">
            <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-background">
                <AvatarImage src={avatar ?? undefined} />
                <AvatarFallback className="text-xl">
                  {" "}
                  {getInitials(user.name)}{" "}
                </AvatarFallback>
              </Avatar>

              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => handleFileChange(e, "avatar")}
                ref={avatarInputRef}
              />
              <Button
                onClick={() => avatarInputRef.current?.click()}
                aria-label="Change avatar"
                variant={"ghost"}
                type="button"
                className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-70"
              >
                <Camera className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                maxLength={50}
                required
              />
            </div>
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium mb-2"
              >
                Username
              </label>
              <Input
                id="username"
                name="username"
                value={formData.username ?? ""}
                onChange={handleInputChange}
                placeholder="Enter your username"
                maxLength={30}
                required
              />
            </div>
            <div>
              <label htmlFor="bio" className="block text-sm font-medium mb-2">
                Bio
              </label>
              <Textarea
                id="bio"
                name="bio"
                value={formData.bio ?? ""}
                onChange={handleInputChange}
                placeholder="Tell us about yourself"
                maxLength={160}
                rows={3}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant={"outline"} onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={updateProfile.isPending}>
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
