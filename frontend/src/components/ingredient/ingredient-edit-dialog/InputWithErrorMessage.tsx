// input 하단에 오류 메시지까지 함께 있는 컴포넌트
export const InputWithErrorMessage = ({
  children,
  errorMessage,
}: {
  children: React.ReactNode;
  errorMessage?: string;
}) => {
  return (
    <div className="flex flex-col items-center gap-0.5">
      {children}
      <div className="h-3 text-red-500">
        {errorMessage ? (
          <span className="caption-large-medium">{errorMessage}</span>
        ) : null}
      </div>
    </div>
  );
};
