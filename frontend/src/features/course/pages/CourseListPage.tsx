import { useCourses } from "../hooks/useCourses";

export default function CourseListPage() {
  const { data, isPending, isError } = useCourses();

  if (isPending) {
    return <p>Đang tải khóa học...</p>;
  }

  if (isError) {
    return <p>Không thể tải danh sách khóa học.</p>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Danh sách khóa học</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data?.content.map((course) => (
          <div key={course.id} className="border rounded-xl p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{course.title}</h2>

            <p>{course.teacherName}</p>

            <p className="text-blue-600 font-bold mt-3">
              {course.price.toLocaleString("vi-VN")} đ
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
