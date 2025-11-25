export interface PostType {
    data: [
        {
            id: number;
            attributes: AttributeDataType;
        }
    ]
}

export interface AttributeDataType {
    slug: string;
    title: string;
    seo: {
        metaTitle: string;
        metaDescription: string;
    },
    heroImage: {
        data: {
            attributes: ImageDataType
        }
    },
    blocks: BlockDataType[],
    publishedAt: string;
}

export interface BlockDataType {
    __component: string;
    label?: string;
    url?: string;
    body?: string;
}

export interface ImageDataType {
    url: string;
    width: number;
    height: number;
    formats: {
        thumbnail: {
            url: string;
        }
    }
}