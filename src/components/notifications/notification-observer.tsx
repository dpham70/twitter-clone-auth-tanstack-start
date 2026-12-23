import { useEffect } from "react";
import { useMarkNotificationsRead } from "@/lib/mutations";

/** Marks every notification as read when the notifications page opens. */
export default function NotificationObserver() {
  const { mutate } = useMarkNotificationsRead();

  useEffect(() => {
    mutate();
  }, [mutate]);

  return null;
}
