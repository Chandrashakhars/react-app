import { StudentForm } from '@/components/students/StudentForm';

interface EditStudentPageProps {
  params: {
    id: string;
  };
}

export default function EditStudentPage({ params }: EditStudentPageProps) {
  const studentId = parseInt(params.id);
  
  return (
    <div className="container mx-auto py-8 px-4">
      <StudentForm studentId={studentId} />
    </div>
  );
}