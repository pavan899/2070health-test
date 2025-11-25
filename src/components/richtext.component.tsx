import { BlockDataType } from '@/types/global-types'
import React from 'react'

export function RichTextComponent(data: BlockDataType) {
  const { body } = data;
  return (
    <div dangerouslySetInnerHTML={{ __html: body || "" }} />
  )
}
