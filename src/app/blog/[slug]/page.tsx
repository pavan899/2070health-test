import React from 'react';
import { PostPageClient } from '@/components/PostPageClient';
import { PostType } from '@/types/global-types'
import { Metadata } from 'next';

export async function generateMetadata() {

    const baseUrl = process.env.NEXT_API_PUBLIC_URL || "http://localhost:3000";

    const postData = await fetch(`${baseUrl}/api/get-post/123`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const post: PostType = await postData.json();

    const seo = post?.data[0]?.attributes?.seo;

    return {
        title: seo?.metaTitle || "",
        description: seo?.metaDescription || "Default meta description for the blog post.",
        robots: "noindex, nofollow"
    }
}

export default async function Page() {

    const baseUrl = process.env.NEXT_API_PUBLIC_URL || "http://localhost:3000";

    const postData = await fetch(`${baseUrl}/api/get-post/123`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const post: PostType = await postData.json();

    const imageUrl = post?.data[0]?.attributes?.heroImage?.data?.attributes?.url;

    // preload images for caching (fast image loads)
    try {
        await fetch(imageUrl);
    } catch (e) {
        console.log("fetching image failed: ", e);
    }

    return (
        <PostPageClient post={post} />
    )
}
