// components/BookingForm.tsx
'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

type BookingFormData = {
  reference_number: string;  
  customer?: string;
  start_date: string;
  //end_date: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | '';
  total_price: number;
  currency: string;
};

type BookingFormProps = {
  initialData?: Partial<BookingFormData>;
  onSubmit: (data: BookingFormData) => void | Promise<void>;
};

const bookingSchema = yup.object().shape({
  reference_number: yup.string().required('Reference number is required'),  
  customer: yup.string().required('Customer is required'),
  start_date: yup.date().required('Date is required'),
  // end_date: yup
  //   .date()
  //   .required('End date is required')
  //   .min(yup.ref('start_date'), 'End date cannot be before start date'),
  status: yup
    .string()
    .oneOf(['pending', 'confirmed', 'cancelled', 'completed', ''])
    .nullable(),
  total_price: yup
    .number()
    .required('Total price is required')
    .min(0, 'Total price cannot be negative'),
  currency: yup
    .string()
    .length(3, 'Currency must be 3 characters')
    .required('Currency is required'),
});

export default function BookingForm({ initialData = {}, onSubmit }: BookingFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      reference_number: '',      
      customer: '',
      start_date: '',
      //end_date: '',
      status: '',
      total_price: 0,
      currency: '',
      ...initialData,
    },
  });

  const prevDataRef = useRef<string>('');
  useEffect(() => {
    const stringified = JSON.stringify(initialData);
    if (prevDataRef.current !== stringified) {
      reset({
        reference_number: '',
        start_date: '',
        //end_date: '',
        status: '',
        total_price: 0,
        currency: '',
        customer: '',
        ...initialData,
      });
      prevDataRef.current = stringified;
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl">
      {/** Each form row */}
      {[
        { label: 'Reference Number', name: 'reference_number', type: 'text' },
        { label: 'Customer', name: 'customer', type: 'text' },
        { label: 'Date', name: 'start_date', type: 'date' },
        //{ label: 'End Date', name: 'end_date', type: 'date' },
        { label: 'Status', name: 'status', type: 'select', options: ['', 'pending', 'confirmed', 'cancelled', 'completed'] },
        { label: 'Total Price', name: 'total_price', type: 'number', step: '0.01' },
        { label: 'Currency', name: 'currency', type: 'text', maxLength: 3 },
        
      ].map((field) => (
        <div key={field.name} className="flex items-center mb-4">
          <label className="w-1/3 font-medium">{field.label}:</label>
          <div className="w-2/3">
            {field.type === 'textarea' ? (
              <textarea {...register(field.name as any)} className="border p-2 w-full" />
            ) : field.type === 'select' ? (
              <select {...register(field.name as any)} className="border p-2 w-full">
                {field.options!.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === '' ? 'Select status' : opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                step={(field as any).step}
                maxLength={(field as any).maxLength}
                {...register(field.name as any)}
                className="border p-2 w-full"
              />
            )}
            <p className="text-red-500 text-sm mt-1">{errors[field.name as keyof BookingFormData]?.message}</p>
          </div>
        </div>
      ))}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {isSubmitting ? 'Submitting...' : 'Save Booking'}
        </button>
      </div>
    </form>
  );
}
