import { AuthUser } from "@/types"
import { formatDate } from "@/utils/date"
import UserAvatar from "../common/Avatar/UserAvatar"
import StatusBadge from "../common/Badge/StatusBadge"
import { Mail, Building2, ShieldCheck } from "lucide-react"
import EditProfileModal from "./Modal/EditProfileModal"
import { getTranslations } from "next-intl/server"

interface Props {
  user: AuthUser
}

const UserInformation = async ({ user }: Props) => {
  const t = await getTranslations("profile")

  if (!user) return null

  const userDetails = [
    { label: t("fields.fullName"), value: user.fullName },
    { label: t("fields.email"), value: user.email },
    { label: t("fields.phoneNumber"), value: user.phoneNumber },
    { label: t("fields.companyName"), value: user.companyName },
    { label: t("fields.lastLogin"), value: formatDate(user.lastLogin) },
    { label: t("fields.joinedOn"), value: formatDate(user.createdAt) },
  ]

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="bg-gradient-to-r from-gray-50 via-white to-blue-50/50 p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <UserAvatar
              image=""
              name={user.fullName}
              className="size-20 sm:size-24"
            />

            <div className="min-w-0">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                {user.fullName}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                <Mail className="size-4 shrink-0" />
                <span className="truncate">{user.email}</span>
              </div>

              {user.companyName && (
                <div className="mt-1.5 flex items-center gap-2 text-sm text-gray-500">
                  <Building2 className="size-4 shrink-0" />
                  <span>{user.companyName}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            {user.status && <StatusBadge status={user.status} />}
            <EditProfileModal user={user} />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2">
          <ShieldCheck className="size-5 text-gray-400" />
          <h3 className="font-semibold text-gray-900">
            {t("personalDetails")}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {userDetails.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition-colors hover:bg-gray-50"
            >
              <p className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                {label}
              </p>
              <p className="mt-2 text-sm font-semibold break-words text-gray-800">
                {value || t("notAvailable")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UserInformation
