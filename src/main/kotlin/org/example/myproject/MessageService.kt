package org.example.myproject

import kotlinx.coroutines.flow.Flow
import org.springframework.stereotype.Service

@Service
class MessageService(private val repository: MessageRepository) {

    //Flow per quando devo ritornare più elementi
    fun getAllMessages(): Flow<Message> {
        return repository.findAll()
    }

    suspend fun createMessage(message: Message): Message {
        return repository.save(message)
    }
}