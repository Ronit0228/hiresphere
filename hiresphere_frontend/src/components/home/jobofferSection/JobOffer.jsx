// import React from 'react'

import JobOfferCard from "./JobOfferCard"
import JobOfferHeader from "./JobOfferHeader"

const JobOffer = () => {
  return (
    <div className="bg-[#fff8ec] px-5 sm:px-15 py-5">
        <JobOfferHeader />
        <JobOfferCard />
    </div>
  )
}

export default JobOffer