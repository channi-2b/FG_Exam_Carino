type MemberProps = {
    name: string;
    course: string;
    status: string;
    email: string;
    phone: string;
   };

function MemberCard({ name, course, status, email, phone }: MemberProps) {
    return <p>
        <strong>{name}</strong> <br />
        {course} <br />
        {status} <br />
        {email} <br />
        {phone} <br />
        </p>;
}

export default MemberCard