import { EditCardWrapper } from '@/components/shared/edit-card-wrapper/EditCardWrapper';

export const WeatherPage = () => {
  return (
    <div>
      <EditCardWrapper period="이번달" isAdded={true}>
        <div className="h-72 w-72">hello</div>
      </EditCardWrapper>
    </div>
  );
};
