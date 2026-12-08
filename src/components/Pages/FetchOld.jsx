
import React, { useEffect, useState } from 'react'
import { fetchPosts } from '../../API/api'

const FetchOld = () => {
    const [loading, setLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [posts, setPosts] = useState([])
    const [currentPage , setCurrentPage] = useState(1)

    const postsPerPage = 10 

    // most important logic for pagination:

    let indexOfLastPost = currentPage * postsPerPage
    let indexOfFirstPost = indexOfLastPost - postsPerPage
    let currentPosts = posts.slice(indexOfFirstPost , indexOfLastPost) 

    // logic for the pagination buttons functionality:
    
    const totalPages = Math.ceil(posts.length / postsPerPage)

    const pageNumbers = Array.from({
        length: totalPages},
        (element , index) => index + 1
    )


    const getPostsData = async () => {
        try {
            setLoading(true)
            setIsError(false)

            const res = await fetchPosts()

            if (res.status === 200) {
                setPosts(res.data)
            } else {
                setPosts([])
                setIsError(true)
            }
        } catch (err) {
            console.log(err)
            setPosts([])
            setIsError(true)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPostsData()
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mx-auto"></div>
                    <p className="text-slate-400 mt-4 font-medium">
                        Loading posts...
                    </p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
                <div className="text-center bg-slate-900 border border-red-500/20 rounded-2xl p-8">
                    <h2 className="text-xl font-bold text-red-400">
                        Something went wrong!
                    </h2>
                    <p className="text-slate-400 mt-2">
                        Unable to fetch posts. Please try again.
                    </p>
                    <button
                        onClick={getPostsData}
                        className="mt-5 px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-950 px-5 py-12">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
                        Explore Content
                    </span>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3">
                        Latest <span className="text-cyan-400">Posts</span>
                    </h1>

                    <p className="text-slate-400 mt-4 max-w-xl mx-auto">
                        Discover interesting posts and explore content from our community.
                    </p>

                    <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-6"></div>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {currentPosts.map((currElem) => {
                        const { id, title, body } = currElem

                        return (
                            <div
                                key={id}
                                className="group bg-slate-900 border border-slate-800 hover:border-cyan-400/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/5"
                            >
                                {/* Card Header */}
                                <div className="flex items-center justify-between mb-5">
                                    <span className="w-10 h-10 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 font-bold">
                                        {id}
                                    </span>

                                    <span className="text-xs font-medium text-slate-500 bg-slate-800 px-3 py-1.5 rounded-full">
                                        POST #{id}
                                    </span>
                                </div>

                                {/* Card Content */}
                                <h2 className="text-xl font-bold text-white leading-snug mb-4 group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
                                    {title}
                                </h2>

                                <p className="text-slate-400 text-sm leading-7 line-clamp-4">
                                    {body}
                                </p>

                                {/* Card Footer */}
                                <div className="border-t border-slate-800 mt-6 pt-4 flex items-center justify-between">
                                    <span className="text-xs text-slate-500">
                                        Community Post
                                    </span>

                                    <span className="text-cyan-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                                        Read More →
                                    </span>
                                </div>
                            </div>
                        )
                    })}

                </div>

                {/* Footer */}
                <p className="text-center text-slate-500 text-sm mt-12">
                    Showing {currentPosts.length} posts
                </p>

            </div>
            <div className='flex gap-4 justify-center mt-4' >


                    {pageNumbers.map((page) => (
    <button
        key={page}
        onClick={() => setCurrentPage(page)}
        className={`px-4 py-2 rounded-lg ${
            currentPage === page
                ? "bg-cyan-500 text-white"
                : "bg-slate-800 text-slate-300"
        }`}
    >
        {page}
    </button>
))}
</div>

        </div>
    )
}

export default FetchOld
