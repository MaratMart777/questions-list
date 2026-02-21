import { baseApi } from "@/shared/api/baseApi";

export const answerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestionById: builder.query({
      query: (id) => {
        return {
          url: `questions/public-questions/${id}`,
        };
      },
    }),
  }),
  overrideExisting: false,
});

export const { useGetQuestionByIdQuery } = answerApi;
