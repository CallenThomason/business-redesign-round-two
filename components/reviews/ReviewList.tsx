import { reviews } from '@/data/review'
import React from 'react'
import ReviewCard from './ReviewCard'

const ReviewList = () => {
  return (
     <ul className="grid grid-cols-2 gap-3 auto-rows-fr w-fit mx-auto">
                    {reviews.map((r, index) => (
                        <li key={index} className="mx-auto w-[384px]">
                            <ReviewCard review={r} />
                        </li>
                    ))}
                </ul>
  )
}

export default ReviewList
