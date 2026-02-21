import { baseApi } from "@/shared/api/baseApi";

export const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPublicQuestions: builder.query({
      query: (params) => {
        return {
          url: "questions/public-questions",
          params: { page: 1, limit: 10, ...params, ignoreCase: true },
        };
      },
    }),
  }),
  overrideExisting: false,
});

export const { useGetPublicQuestionsQuery } = questionApi;
