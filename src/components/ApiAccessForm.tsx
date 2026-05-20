// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { apiAccessSchema } from '../hooks/useApiAccessPresenter'
// import type { ApiAccessFormValues } from '../hooks/useApiAccessPresenter'
// import { TextField } from './TextField'
// import Button from './Button'

// interface ApiAccessFormProps {
//   onSubmit: (values: ApiAccessFormValues) => void
//   loading: boolean
// }

// export function ApiAccessForm({ onSubmit, loading }: ApiAccessFormProps) {
//   const { register, handleSubmit, formState: { errors } } = useForm<ApiAccessFormValues>({
//     resolver: zodResolver(apiAccessSchema),
//   })

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       <TextField
//         label="API Endpoint"
//         {...register('endpoint')}
//         error={errors.endpoint?.message}
//       />
//       <select {...register('method')} className="border p-2">
//         <option value="GET">GET</option>
//         <option value="POST">POST</option>
//       </select>
//       <TextField
//         label="Payload (JSON, opsional untuk POST)"
//         {...register('payload')}
//         error={errors.payload?.message}
//       />
//       <Button type="submit" disabled={loading} label={loading ? 'Loading...' : 'Submit'} />
//     </form>
//   )
// }