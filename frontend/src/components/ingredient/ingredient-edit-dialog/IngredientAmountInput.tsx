import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from 'react-hook-form';

import { Input } from '@/components/shared/shadcn-ui';
import type { IngredientFormValues } from '@/types/ingredient';
import { cn } from '@/utils/shared';

interface IngredientAmountInputProps {
  index: number;
  register: UseFormRegister<IngredientFormValues>;
  formErrors: FieldErrors<IngredientFormValues>;
  isIngredientRowEmpty: (index: number) => boolean;
  setValue: UseFormSetValue<IngredientFormValues>;
}

export const IngredientAmountInput = ({
  index,
  register,
  formErrors,
}: IngredientAmountInputProps) => {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <Input
        autoComplete="off"
        //type="number"
        {...register(`ingredients.${index}.quantity`, {
          pattern: {
            value: /^[0-9]+$/,
            message: '숫자만 입력 가능',
          },
          maxLength: { value: 5, message: '최대 5글자' },
        })}
        placeholder="용량"
        className={cn(
          formErrors.ingredients?.[index]?.quantity
            ? 'border-others-negative'
            : 'border-transparent',
          'no-spinner bg-grey-200 rounded-200 placeholder:text-grey-400 h-10.5 w-20 border p-250 text-center',
        )}
      />
      <div className="h-3 text-red-500">
        {formErrors.ingredients?.[index]?.quantity ? (
          <span className="caption-large-medium">
            {formErrors.ingredients?.[index]?.quantity?.message ?? ''}
          </span>
        ) : null}
      </div>
    </div>
  );
};
