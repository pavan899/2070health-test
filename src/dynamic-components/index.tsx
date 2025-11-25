import React from 'react';
import { RichTextComponent } from '@/components/richtext.component';
import { CtaBannerComponent } from '@/components/ctabanner.component';
import { BlockDataType } from '@/types/global-types';

export default function Page({ block }: { block: BlockDataType }) {
    const { __component } = block;
    switch (__component) {
        case "shared.rich-text":
            return <RichTextComponent {...block} />

        case "shared.cta-banner":
            return <CtaBannerComponent {...block} />
    }
}
