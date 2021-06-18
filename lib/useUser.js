import { useEffect } from 'react'
import Router from 'next/router'
import useSWR from 'swr'
import appConfig from "../configs/appConfig"
import fetcher from "./fetchJson"

export default async function useUser() {
  // const { data } = useSWR(appConfig.apis.user, fetcher, {refreshInterval: 1000})
  const data = await fetcher(appConfig.apis.user)

  return data
}
