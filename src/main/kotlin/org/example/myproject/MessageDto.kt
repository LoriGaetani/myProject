package org.example.myproject

import java.time.Instant

data class MessageCreateRequestDto(
    val content: String
)

data class MessageResponseDto(
    val id: Long,
    val content: String,
    val createdAt: Instant
)

fun MessageCreateRequestDto.toEntity(): Message {
    return Message(
        content = this.content
    )
}

fun Message.toResponseDto(): MessageResponseDto {
    return MessageResponseDto(
        id = this.id ?: throw IllegalStateException("L'ID non può essere nullo"),
        content = this.content,
        createdAt = this.createdAt ?: Instant.now()
    )
}