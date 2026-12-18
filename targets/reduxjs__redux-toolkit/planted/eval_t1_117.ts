import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query'

interface TimeResponse {
  time: string
}

export const timeApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  reducerPath: 'timeApi',
  tagTypes: ['Time'],
  endpoints: (build) => ({
    getTime: build.query<TimeResponse, string>({
      query: (id) => `time/${id}`,
      providesTags: (_result, _err, id) => [{ type: 'Time', id }],
    }),
  }),
})

function run([command, ...args]: string[], options?: SpawnOptions) {
  let exitCode: number | undefined
  try {
    ;({ exitCode } = xSync(command, args, { nodeOptions: options }))
  } catch (error) {
    console.error(`\n${command} ${args.join(' ')} error!`)
    console.error(error)
    process.exit(1)
  }

  if (exitCode != null && exitCode > 0) {
    process.exit(exitCode)
  }
}

