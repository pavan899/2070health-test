import { BlockDataType, PostType } from '@/types/global-types'
import Image from 'next/image'

import DynamicComponent from "@/dynamic-components"

export function PostPageClient({ post }: { post: PostType }) {

    return (
        <div>
            <div className="w-full p-4 bg-white border-b border-gray-100 sticky top-0">
                Header
            </div>

            <div className="p-8 px-8 sm:px-48">
                <h1 className="font-bold text-3xl mb-4 text-center">
                    {post?.data[0]?.attributes?.title}
                </h1>
                <div>
                    <Image
                        src={post?.data[0]?.attributes?.heroImage?.data?.attributes?.url}
                        width={post?.data[0]?.attributes?.heroImage?.data?.attributes?.width}
                        height={post?.data[0]?.attributes?.heroImage?.data?.attributes?.height}
                        className="w-full h-auto rounded-lg"
                        alt="Hero-image"
                        priority
                        fetchPriority='high'
                    />
                </div>

                <div className="flex flex-col gap-4 mt-4">
                    {
                        post?.data[0]?.attributes?.blocks?.map((block: BlockDataType, _key: number) => {
                            return <DynamicComponent key={_key} block={block} />
                        })
                    }
                </div>

            </div>


        </div>
    )
}
