import { StudentTypes } from "@/utils/Types"
import { Spin, Table, Button, Space, Popconfirm, message } from "antd"
import { SetStateAction } from "react"

type DataDisplay = {
    isLoading: boolean,
    students: StudentTypes[],
    setStudents: React.Dispatch<SetStateAction<StudentTypes[]>>,
    setIsEditModalVisible: React.Dispatch<SetStateAction<boolean>>,
    setCurrentStudent: React.Dispatch<SetStateAction<StudentTypes>>
}

function DataDisplay({ isLoading, students, setStudents, setIsEditModalVisible, setCurrentStudent }: DataDisplay) {
    const [ messageApi, contextHolder ] = message.useMessage()

    const StudentColumns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: "20%",
            render: (text: string) => <span className="font-mono text-sm">{text}</span>,
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a: StudentTypes, b: StudentTypes) => a.name.localeCompare(b.name),
        },
        {
            title: 'Age',
            dataIndex: 'age',
            key: 'age',
        },
        {
            title: 'Grade',
            dataIndex: 'grade',
            key: 'grade',
            render: (grade: string) => <span>{ grade.toUpperCase() }</span>
        },
        {
            title: 'Actions',
            dataIndex: 'actions',
            key: 'action',
            width: "20%",
            render: (_: StudentTypes, record: StudentTypes) => (
                <Space>
                    <Button 
                        type="primary" 
                        onClick={() => {
                            setIsEditModalVisible(true);
                            setCurrentStudent(record)
                        }}
                    >
                        Edit
                    </Button>

                    
                    <Popconfirm
                        title="Delete the student"
                        description={`Delete student ${record.id} - ${record.name}`}
                        onConfirm={() => removeStudent(record.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button type="primary" danger>
                            Delete
                        </Button>
                    </Popconfirm>
                </Space>
            )
        },
    ];

    async function removeStudent(id: string) {
        try {
            const response = await fetch(`/api/students/${id}`, {
                method: 'DELETE',
            })

            if (!response.ok) {
                throw new Error('Failed to remove student');
            }

            messageApi.success(`Succesfully deleted student ${id}`);
            const filteredStudents = students.filter(s => s.id !== id);
            setStudents(filteredStudents)
        } catch (error) {
            console.error("Error deleting student", error);
            messageApi.error("Failed to delete student")
        }
    }

    return (
        <div>
            { contextHolder }
            {
                isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Spin size="large" />
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-lg shadow-inner">
                        <Table
                            columns={StudentColumns}
                            dataSource={ students.map(s => ({ ...s, key: s.id }))}
                            pagination={{ pageSize: 5 }}
                            bordered
                            className="ant-table-striped"
                        />
                    </div>
                )
            }
        </div>
    )
}

export default DataDisplay
