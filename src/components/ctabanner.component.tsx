import { BlockDataType } from '@/types/global-types'
import React from 'react'

export function CtaBannerComponent(data: BlockDataType) {

  const { label = "", url = "" } = data;

  return (
    <>
      <a
        href={url}
        className={
          `px-4 py-2 font-semibold text-md bg-orange-400 text-white rounded-md w-fit hover:bg-orange-500`
        }
      >
        {label}
      </a>
    </>
  )
}
