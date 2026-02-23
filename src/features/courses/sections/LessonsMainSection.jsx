import React, { useState ,useEffect } from 'react'
import { Dot } from 'lucide-react'
import { formatMinutes } from "@/utils/duration";
import { Button, FileViewer } from '@/components/ui'
import Overview from './Overview';
import QuestionAnswers from './QuestionAnswers';
// import { Video } from '../../../components/content';
import PDFViewer from '../../../components/content/viewers/PDFViewer';
import WordViewer from '../../../components/content/viewers/WordViewer';
import ZoomControls from '../../../components/ui/FileViewer/ZoomControls';


function LessonsMainSection({ lesson, error, activeLesson, setButtonAction }) {
    const [activeTab, setActiveTab] = useState("overview");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Add this inside your component
    useEffect(() => {
        setCurrentPage(1);
        setTotalPages(1);
    }, [lesson?.file_url]); // Runs whenever the file changes

    if (error) return <p>Failed to load course</p>;


    if (!activeLesson || !lesson) {
        return (
            <main className="flex-1 flex items-center justify-center">
                <p className="text-muted-foreground">Loading lesson...</p>
            </main>
        );
    }


    return (
        <main className="flex-1 overflow-y-auto p-3">
            <h1 className="text-xl font-semibold">
                {activeLesson.moduleIndex + 1}.{activeLesson.lessonIndex + 1}{" "}
                {lesson?.title}
            </h1>
            <div className="flex items-center text-sm text-muted-foreground text-dark-gray">
                <span>{lesson?.type}</span>
                <Dot />
                {lesson?.type === "video" && (
                    <>
                        <span>{formatMinutes(lesson?.duration_minutes)}</span>
                        <Dot />
                    </>
                )}

                <span>{lesson?.status}</span>
            </div>
            <div className='flex justify-center h-[700px] w-full mt-4 border rounded-lg overflow-hidden'>
                {lesson?.type === "video" ? (
                    <video
                        className="h-full w-full rounded-lg"
                        src={lesson.video_url}
                        controls
                    />
                ) : lesson?.type === "file" ? (

                    <ZoomControls
                        key={lesson.file_url}
                        title={lesson?.title || "Document"}
                        totalPages={totalPages}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        fileUrl={lesson.file_url}
                    >
                        {lesson?.file_type === "pdf" && (
                            <PDFViewer
                                url={lesson.file_url}
                                currentPage={currentPage}
                                totalPages={totalPages}
                                setCurrentPage={setCurrentPage}
                                setTotalPages={setTotalPages}
                            />
                        )}

                        {lesson?.file_type === "word" && (
                            <WordViewer
                                url={lesson.file_url}
                                // url="/qset.docx"
                                currentPage={currentPage}
                                totalPages={totalPages}
                                setCurrentPage={setCurrentPage}
                                setTotalPages={setTotalPages}
                            />
                        )}

                    </ZoomControls>

                ) : null}

            </div>

            <div className="flex justify-between items-center pt-4">
                <div className='flex gap-4 w-[30%]'>
                    <Button
                        buttonName="Previous"
                        bgClass="bg-white"
                        textClass="text-black"
                        onClick={() => setButtonAction("previous")}
                    />
                    <Button
                        buttonName="Next"
                        bgClass="bg-primary"
                        textClass="text-white"
                        onClick={() => setButtonAction("next")}
                    />
                </div>
                <div>
                    <Button
                        buttonName="Mark as Completed"
                        bgClass="bg-white"
                        textClass="text-black"
                    />
                </div>
            </div>
            <div className="mt-6">
                <div className="flex gap-6 border-b">
                    <button
                        onClick={() => setActiveTab("overview")}
                        className={`pb-2 font-semibold ${activeTab === "overview"
                            ? "border-b-2 border-primary text-primary"
                            : "text-muted-foreground"
                            }`}
                    >
                        Overview
                    </button>

                    <button
                        onClick={() => setActiveTab("qa")}
                        className={`pb-2 font-semibold ${activeTab === "qa"
                            ? "border-b-2 border-primary text-primary"
                            : "text-muted-foreground"
                            }`}
                    >
                        Q&amp;A
                    </button>
                </div>

                <div className="py-5">
                    {activeTab === "overview" && <Overview lesson={lesson} />}
                    {activeTab === "qa" && <QuestionAnswers />}
                </div>
            </div>

        </main>
    )
}

export default LessonsMainSection
