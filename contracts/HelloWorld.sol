// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract HelloWorld {
    address public owner;

    struct MessageData {
        string name;
        string message;
        uint256 timestamp;
    }

    //   eko<... name ...> => `hello`
    mapping(string => string) public messageByName;

    //   eko<... name ...> => true
    mapping(string => bool) public hasCreated;
    MessageData[] public messages;

    event CreatedMessageBy(
        string name,
        string messageLatest,
        uint256 timestamp
    );

    function createMessage(string memory _name, string memory _msg) external {
        require(!hasCreated[_name], "you have created a message!");
        messageByName[_name] = _msg;

        messages.push(
            MessageData({
                name: _name,
                message: _msg,
                timestamp: block.timestamp
            })
        );

        hasCreated[_name] = true;

        emit CreatedMessageBy(_name, _msg, block.timestamp);
    }

    function getMessages() external view returns (MessageData[] memory) {
        return messages;
    }
}
