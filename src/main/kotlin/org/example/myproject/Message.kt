package org.example.myproject

import org.springframework.data.annotation.CreatedDate
import org.springframework.data.relational.core.mapping.Table
import org.springframework.data.annotation.Id
import java.time.Instant

@Table("messages")
data class Message(
    @Id
    val id: Long? = null,
    val content: String,
    @CreatedDate
    val createdAt: Instant? = null,
)