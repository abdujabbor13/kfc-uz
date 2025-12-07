import { createApi } from "@reduxjs/toolkit/query/react"
import menuData from "../../data.json"

export const appFetch = createApi({
  reducerPath: "appFetch",

  baseQuery: async () => {
    return { data: menuData }
  },

  endpoints: (builder) => ({
    getMenu: builder.query({
      query: () => "",
    })
  })
})


export const { useGetMenuQuery } = appFetch