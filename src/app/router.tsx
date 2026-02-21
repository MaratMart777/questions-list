import { createBrowserRouter } from "react-router-dom";
import QuestionsPage from "../pages/questions/ui/QuestionsPage";
import QuestionDetailPage from "../pages/question-detail/ui/QuestionDetailPage";
import NotFoundPage from "../pages/error/ui/NotFoundPage";
import MainLayout from "./layouts/MainLayout";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    path: "/",
    children: [
      {
        element: <QuestionsPage />,
        index: true,
      },
      {
        element: <QuestionDetailPage />,
        path: "/questions/:id",
      },
      {
        element: <NotFoundPage />,
        path: "*",
      },
    ],
  },
]);
