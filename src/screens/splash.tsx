const SplashScreen = () => {
    return (
        <div className="size-full flex flex-col items-center justify-between p-4">
            <div></div>

            <div className="flex flex-col items-center gap-4">
                <h1>GRADER</h1>
                <p>The Computation And Grading Software for Peak Schools.</p>
            </div>

            <div className="w-full flex items-center justify-end">
                <small>Made with ❤️ by emmathedeveloper</small>
            </div>
        </div>
    );
}

export default SplashScreen;