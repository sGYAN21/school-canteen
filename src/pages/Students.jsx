import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

import StudentListItem from "../components/StudentListItem";
import CreateStudentForm from "../components/CreateStudentForm";
import { Users } from "lucide-react";

export default function Students() {
  const { data: students, isLoading, isError } = useQuery({
    queryKey: ["students"],
    queryFn: api.getStudents,
  });

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-700 shadow-inner">
          <Users size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Students Directory</h1>
          <p className="text-gray-500 mt-1 font-medium">Manage canteen accounts and track spending.</p>
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row gap-8">
        <div className="w-full lg:w-2/3">
          {isLoading ? (
            <div className="flex justify-center flex-col items-center h-[50vh]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600 mb-4"></div>
              <p className="text-gray-500 font-medium">Loading students directory...</p>
            </div>
          ) : isError ? (
            <div className="text-center bg-red-50 text-red-600 mt-4 p-6 rounded-2xl border border-red-100">
              <h2 className="text-lg font-bold">Failed to load students</h2>
            </div>
          ) : (
            <div className="space-y-4">
              {students?.map((student) => (
                <StudentListItem key={student.id} student={student} />
              ))}
              {students?.length === 0 && (
                <div className="text-center py-16 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300 font-medium">
                  <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <Users size={28} className="text-gray-300" />
                  </div>
                  No students in the system. Add one using the form.
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="w-full lg:w-1/3">
          <CreateStudentForm />
        </div>
      </div>
    </div>
  );
}
