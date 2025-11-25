import { NextApiRequest } from "next";
import { NextResponse, NextRequest } from "next/server";

const data = {
    "data": [
        {
            "id": 1,
            "attributes": {
                "slug": "marketing-campaign-2025",
                "title": "Future of MarTech",
                "seo": {
                    "metaTitle": "The Future of MarTech | 2025 Guide",
                    "metaDescription": "A complete guide to marketing technology."
                },
                "heroImage": {
                    "data": {
                        "attributes": {
                            "url": "https://res.cloudinary.com/ooloth/image/upload/c_scale,f_auto,q_auto,w_1440/v1/mu/laptop-with-code",
                            "width": 1920,
                            "height": 1080,
                            "formats": {
                                "thumbnail": { "url": "/uploads/thumbnail_hero.jpg" }
                            }
                        }
                    }
                },
                "blocks": [
                    {
                        "__component": "shared.rich-text",
                        "body": "<p>Here is the main content...</p>"
                    },
                    {
                        "__component": "shared.cta-banner",
                        "label": "Sign Up Now",
                        "url": "/signup"
                    }
                ],
                "publishedAt": "2025-11-20T10:00:00.000Z"
            }
        }
    ]
}

export function GET({ params }: any) {
    return NextResponse.json({ ...data })
}