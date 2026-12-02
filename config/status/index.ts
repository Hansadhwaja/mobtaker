export const statusConfig = {
  // General / Account statuses
  active: {
    color: "bg-green-500/10 text-green-600 border-green-500/20",
  },
  inactive: {
    color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
  },
  blocked: {
    color: "bg-red-500/10 text-red-600 border-red-500/20",
  },
  trial: {
    color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  suspended: {
    color: "bg-red-500/10 text-red-600 border-red-500/20",
  },

  // Quote request statuses
  pending: {
    color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  },
  approved: {
    color: "bg-green-500/10 text-green-600 border-green-500/20",
  },
  rejected: {
    color: "bg-red-500/10 text-red-600 border-red-500/20",
  },
  cancelled: {
    color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
  },
  processing: {
    color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },

  // General workflow statuses
  open: {
    color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  inprogress: {
    color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  },
  resolved: {
    color: "bg-green-500/10 text-green-600 border-green-500/20",
  },
  completed: {
    color: "bg-green-500/10 text-green-600 border-green-500/20",
  },
  ongoing: {
    color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  },
  planned: {
    color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  in_review: {
    color: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  },
  contacted: {
    color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
  },
} as const
