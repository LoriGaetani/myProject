package org.example.myproject

import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/v1/messages")
class MessageController(private val service: MessageService) {

    @GetMapping
    fun getAllMessages(): Flow<MessageResponseDto> {

        return service.getAllMessages().map { entity ->
            entity.toResponseDto()
        }
    }

    @PostMapping
    suspend fun createMessage(@RequestBody request: MessageCreateRequestDto): MessageResponseDto {
        val entityToSave = request.toEntity()
        val savedEntity = service.createMessage(entityToSave)

        return savedEntity.toResponseDto()
    }
}