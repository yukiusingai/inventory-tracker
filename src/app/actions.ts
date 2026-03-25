'use server'

import { PrismaClient } from '@prisma/client'
import { revalidatePath } from 'next/cache'

const prisma = new PrismaClient()

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string
  const sku = formData.get('sku') as string
  const quantityStr = formData.get('quantity') as string

  if (!name || name.trim() === '') {
    return { error: 'Name cannot be empty' }
  }

  const quantity = parseInt(quantityStr, 10)
  if (isNaN(quantity) || quantity < 0) {
    return { error: 'Quantity must be a valid positive integer' }
  }

  try {
    const newProduct = await prisma.product.create({
      data: {
        name,
        sku: sku || null,
        quantity,
      },
    })
    revalidatePath('/')
    return { success: true, product: newProduct }
  } catch (e) {
    return { error: 'Failed to add product' }
  }
}

export async function updateQuantity(id: string, newQuantity: number) {
  if (newQuantity < 0) {
    return { error: 'Quantity cannot be negative' }
  }
  try {
    await prisma.product.update({
      where: { id },
      data: { quantity: newQuantity },
    })
    revalidatePath('/')
    return { success: true }
  } catch (e) {
    return { error: 'Failed to update quantity' }
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({
      where: { id },
    })
    revalidatePath('/')
    return { success: true }
  } catch (e) {
    return { error: 'Failed to delete product' }
  }
}