import { useQuery } from "@tanstack/react-query"
import { fetchSinglePost } from "../../API/api"
import { Link, useParams } from "react-router-dom"

export const FetchIndvPost = () => {
    const { id } = useParams()

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["post", id],
        queryFn: () => fetchSinglePost(id),
    })

    const post = data?.data || data

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mx-auto"></div>
                    <p className="text-slate-400 mt-4 font-medium">
                        Loading post details...
                    </p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
                <div className="text-center bg-slate-900 border border-red-500/20 rounded-2xl p-8 max-w-md w-full">
                    <h2 className="text-xl font-bold text-red-400">
                        Something went wrong!
                    </h2>
                    <p className="text-slate-400 mt-2 text-sm">
                        {error?.message || "Unable to fetch post details."}
                    </p>
                    <Link
                        to="/rq"
                        className="inline-block mt-6 px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition"
                    >
                        ← Go Back
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-950 px-5 py-16 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                
                {/* Top Label */}
                <div className="mb-6 flex items-center justify-between">
                    <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">
                        Post Details
                    </span>
                    <span className="text-xs font-medium text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
                        Author ID: #{post?.userId}
                    </span>
                </div>

                {/* Main Post Card */}
                <article className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl shadow-cyan-500/5">
                    
                    {/* Post Badge */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-11 h-11 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 font-bold text-lg border border-cyan-400/20">
                            {post?.id}
                        </span>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">
                                Article Reference
                            </p>
                            <p className="text-sm font-semibold text-slate-300">
                                POST #{post?.id}
                            </p>
                        </div>
                    </div>

                    {/* Title */}
                    <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight capitalize">
                        {post?.title}
                    </h1>

                    {/* Divider */}
                    <div className="w-20 h-1 bg-cyan-400 rounded-full my-6"></div>

                    {/* Body (whitespace-pre-line API ke \n line breaks ko preserve rakhega) */}
                    <p className="text-slate-300 text-base md:text-lg leading-8 whitespace-pre-line">
                        {post?.body}
                    </p>

                    {/* Footer with Go Back Button */}
                    <div className="border-t border-slate-800 mt-10 pt-6 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                            Published by User #{post?.userId}
                        </span>

                        <Link
                            to="/rq"
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl transition-all duration-200 hover:-translate-x-0.5 shadow-lg shadow-cyan-500/20"
                        >
                            <span>←</span>
                            <span>Go Back</span>
                        </Link>
                    </div>

                </article>
            </div>
        </div>
    )
}