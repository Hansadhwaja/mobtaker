import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

interface UserAvatarProps {
  name?: string
  image?: string | null
  className?: string
}

const UserAvatar = ({
  name = "User",
  image,
  className,
}: UserAvatarProps) => {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return (
    <Avatar className={className}>
      {image && <AvatarImage src={image} alt={name} />}

      <AvatarFallback>
        {initials || "U"}
      </AvatarFallback>
    </Avatar>
  )
}

export default UserAvatar