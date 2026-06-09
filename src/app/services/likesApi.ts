import type { Like } from "../type";
import { api } from "./api";

export const likesApi = api.injectEndpoints({
    endpoints: (builder) => ({
        likePost: builder.mutation<Like, {postId: string}>({
            query: (body) => ({
                url: '/likes',
                method: 'POST',
                body
            })
        }),
        
        unlikePost: builder.mutation<void, string>({
            query: (id)=> ({
                url:`/likes/${id}`,
                method: "DELETE"
            })
        }),
    })
})

export const {
    useLikePostMutation,
    useUnlikePostMutation
} = likesApi

export const {
    endpoints: {likePost, unlikePost}
} = likesApi